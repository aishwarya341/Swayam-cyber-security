import { Component, Input } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LogVisualizerComponent } from '../log-visualizer/log-visualizer.component';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';  // import HttpClientModule

@Component({
  selector: 'app-log-uploader',
  standalone: true,
  imports: [CommonModule,  HttpClientModule, LogVisualizerComponent],
  templateUrl: './log-uploader.component.html',
  styleUrl: './log-uploader.component.css'
})
export class LogUploaderComponent {
  
   @Input() results: any;
  logText = '';
  // results: any;
 
  constructor(private http: HttpClient) {}
 
  onFileChange(event: any) {
    const reader = new FileReader();
    reader.onload = () => this.logText = reader.result as string;
    reader.readAsText(event.target.files[0]);
  }
 
  analyze() {
    this.http.post('http://192.168.1.180:8000/detect', {
      log_data: this.logText
    }).subscribe((data: any) => this.results = data);
  }
}