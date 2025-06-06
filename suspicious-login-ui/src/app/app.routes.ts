import { Routes } from '@angular/router';
import { provideRouter } from '@angular/router';

import { LogUploaderComponent } from './log-uploader/log-uploader.component';
import { LogVisualizerComponent } from './log-visualizer/log-visualizer.component';



export const routes: Routes = [
  { path: 'log-uploader', component: LogUploaderComponent },
  { path: 'log-visualizer', component: LogVisualizerComponent },
  { path: '', redirectTo: 'log-uploader', pathMatch: 'full' },  // default route
];

export const appRouter = provideRouter(routes);