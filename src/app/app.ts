import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FlowbiteService } from './core/services/flowbite/flowbite.service';
import { FooterComponent } from './core/components/footer/footer.component';
import { NotFoundComponent } from './features/static-pages/not-found/not-found.component';
import { NgxSpinnerModule, NgxSpinnerService } from "ngx-spinner";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,NotFoundComponent, FooterComponent ,NgxSpinnerModule,
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  

private readonly flowbiteService = inject (FlowbiteService) ;

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      flowbite.initFlowbite();
    });

    


  }

}
