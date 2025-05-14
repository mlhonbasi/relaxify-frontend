import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BreathingModel } from '../../../../models/breathing.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-breathing-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './breathing-list.component.html',
  styleUrls: ['./breathing-list.component.css']
})
export class BreathingListComponent implements OnInit {
  contents: BreathingModel[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<BreathingModel[]>('https://localhost:44399/api/breathingcontent')
      .subscribe(data => this.contents = data);
  }
}
