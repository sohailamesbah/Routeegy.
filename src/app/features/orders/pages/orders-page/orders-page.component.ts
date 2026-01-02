import { Component, inject, OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-orders-page',
  imports: [DatePipe],
  templateUrl: './orders-page.component.html',
  styleUrl: './orders-page.component.css',
})
export class OrdersPageComponent implements OnInit {

public readonly orderService = inject(OrderService)


ngOnInit() :void{
this.getUserOrders()
}



getUserOrders() : void{
this.orderService.getUserOrders()
}




calculateAllOrdersTotal(): number {
  if (!this.orderService.userOrders) return 0;
  return this.orderService.userOrders.reduce((acc, order) => acc + order.totalOrderPrice, 0);
}



}
