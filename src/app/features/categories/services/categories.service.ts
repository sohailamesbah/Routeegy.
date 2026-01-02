import {  Injectable } from '@angular/core';
import {   IAllCategoriesResponse, ICategory,  } from '../interfaces/IAllCategoriesResponse';
import { basehttp } from '../../../core/utilities/base-http.services';
import { environment } from '../../../../environments/environment';
import { APP_APIS } from '../../../core/constants/app-apis';
import { IAllSubcategoriesResponse } from '../subcategories/interfaces/IAllSubcategoriesResponse';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService extends basehttp {

  allCategories!:ICategory[]

getAllCategories(){

return this.http.get<IAllCategoriesResponse>(APP_APIS.CATEGORIES.allCategories
  
)
      .subscribe((response) => {
        this.allCategories = response.data
      });
    
    }




getSubCategories(categoryId: string) {
    return this.http.get<IAllSubcategoriesResponse>(`${APP_APIS.CATEGORIES.allCategories}/${categoryId}/subcategories`);
  }




}
