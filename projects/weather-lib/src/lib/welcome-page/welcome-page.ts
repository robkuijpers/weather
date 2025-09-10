import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'welcome-page',
  templateUrl: './welcome-page.html',
  styleUrls: ['./welcome-page.scss'],
  imports: [RouterLink, RouterLinkActive, MatButtonModule, MatSelectModule, MatInputModule, MatFormFieldModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class WelcomePage {
    pageTitle = 'Angular Material Form';
};

