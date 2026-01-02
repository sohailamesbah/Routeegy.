import { Pipe, PipeTransform } from "@angular/core";
import { allProducts } from "../../features/home/interfaces/IALLProductsResponse";


@Pipe ({
    name : 'filterItems',
})

export class FilterPipe implements PipeTransform{
    transform(items: any[],  searchText: string , keys:string[] ) :any[] {
        return items.filter((item) => 
        
            keys.some(key => item[key].toLowerCase().includes(searchText.toLowerCase()))
        
        ) ;
    }
}