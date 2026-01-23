import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { TaskList } from './components/task-list/task-list';
import { Navbar } from './components/navbar/navbar';
import { TaskForm } from './components/task-form/task-form';

const routes: Routes = [
  {path:'', component: Home},
  {path:'tasks', component: TaskList},
  {path:'tasks/new', component: TaskForm},
  {path:'task/edit/:id', component: TaskForm},
  {path:'**', component: Home}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {}
