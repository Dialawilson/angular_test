import { Component, signal, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Btn } from './btn/btn';
import { Navbar } from './navbar/navbar';
import { UserService, User } from './service/user.service';
import { SearchBar } from "./search-bar/search-bar";
import { PageList } from "./page-list/page-list";

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [Btn, Navbar, RouterOutlet, SearchBar, PageList],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  protected readonly title = signal('test-app');
  private userService = inject(UserService); // Inject UserService using Angular's inject function

  users = signal<User[]>([]);
  isLoading = signal<boolean>(true); 
  errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data: User[]) => {
        this.users.set(data);
        this.isLoading.set(false);
      },
      error: (err)=>{
        console.error('API Error: ', err);
        this.errorMessage.set('Failed to fetch users. please try again later');
        this.isLoading.set(false)
      }
    });
  }
}
