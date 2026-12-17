import { Component } from '@angular/core';

import { IgxGridComponent } from 'igniteui-angular';

import { DATA } from "./customers";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'kb3306-app1';
  public data: any[];

  constructor() {
    this.data = DATA;
  }

  public ngOnInit() {
  }

  public pinButtonClick(grid: IgxGridComponent){
    grid.pinRow("ALFKI");
    grid.reflow();
  }

  public unpinButtonClick(grid: IgxGridComponent){
    grid.unpinRow("ALFKI");
    grid.reflow();
  }
}
