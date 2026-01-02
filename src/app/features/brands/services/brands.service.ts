import { Injectable } from '@angular/core';
import { basehttp } from '../../../core/utilities/base-http.services';
import { APP_APIS } from '../../../core/constants/app-apis';
import {IAllBrandsResponse, allBrands} from '../interfaces/IAllBrandsResponse'

@Injectable({
  providedIn: 'root',
})
export class BrandsService extends basehttp {
  

allBrands!: allBrands[];

getAllBrands(): void{
  this.http.get<IAllBrandsResponse>(APP_APIS.BRANDS.allBrands).subscribe({
    next:response => {
      this.allBrands = response.data
    }
  })
}




}
