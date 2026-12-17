import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './customers';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly data = DATA;
  private readonly grid = viewChild.required(IgxGridComponent);

  protected pinButtonClick() {
    const grid = this.grid();
    grid.pinRow('ALFKI');
    grid.reflow();
  }

  protected unpinButtonClick() {
    const grid = this.grid();
    grid.unpinRow('ALFKI');
    grid.reflow();
  }
}
