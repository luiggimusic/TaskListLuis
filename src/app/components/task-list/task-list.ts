import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task';;
import { Task } from '../../models/task';




@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {

  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  searchTerm: string = '';

  constructor(private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) { }


  ngOnInit(): void {
    this.loadTasks();
  }


  loadTasks(): void {


    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data.slice(0, 20);
        this.filteredTasks = this.tasks;
        this.cdr.detectChanges();
      }
    })
  }


  filterTasks(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredTasks = this.tasks.filter(task => task.title.toLowerCase().includes(term));
  }

  borrarTarea(task: Task): void {
    if (!task.id) return;

    const confirmed = confirm('elimnar?');
    if (!confirmed) return;

    this.taskService.deleteTask(task.id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== task.id);

        this.filterTasks();
        this.cdr.detectChanges()
      }
    })

  }


}
