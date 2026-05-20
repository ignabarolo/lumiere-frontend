import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DateFormatPipe } from '@shared/pipes/date-format.pipe';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-detail',
  imports: [DateFormatPipe],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css',
})
export class UserDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private userService = inject(UserService);

  readonly user = this.userService.selectedUser;
  readonly isLoading = this.userService.isLoading;
  readonly error = this.userService.error;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.userService.loadUserById(id);
    }
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }

  clearSelection(): void {
    this.userService.clearSelectedUser();
  }
}
