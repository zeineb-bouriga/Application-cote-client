import { Component, inject, input, numberAttribute, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfServices } from '../../../services/conf-services';
import { Conference } from '../../../models/conference';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {
  idAct!:number
  id=input.required({transform:numberAttribute})

  confService=inject(ConfServices)
  confD=signal<Conference|undefined>(undefined);
  
  activeRoute=inject(ActivatedRoute)

  constructor(private acvRoute:ActivatedRoute){
    console.log(acvRoute)
    this.idAct=this.acvRoute.snapshot.params['idAct']
    console.log(this.idAct)

    
  }
  ngOnInit(){
    this.confD.set(this.confService.getById(this.id()))
  }
}
