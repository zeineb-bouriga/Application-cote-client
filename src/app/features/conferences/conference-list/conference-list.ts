import { Component, inject, output, signal } from '@angular/core';
import { Conference } from '../../../models/conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { ConfServices } from '../../../services/conf-services';


@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule,Card,Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  x=signal(1);
  confService=inject(ConfServices);
  constructor(){this.x.set(2)
    console.log(this.x)
  }
  searchItem =""
  //favoriteList : Conference[] =[]
  favoriteList=signal<Conference[]>([])
  title:string ="Liste des conferences"
  
 addToFavorite(conf:Conference){
  if(this.favoriteList().includes(conf)){
    return alert('conf existe')
  }else{
    this.favoriteList().push(conf);
  }
 }
 liker(confId:number){
  return this.confService.confList.update(
    confs=>confs.map((conf)=>conf.id==confId? {...conf, nbLikes:conf.nbLikes+1}:conf)
  );
 }

 search(){
  return this.confService.getlist().filter((conf)=>conf.titre.toLowerCase().includes(this.searchItem.toLowerCase())) }
}
