import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@environments/environment';
import { UserResponse } from '../types/user.response';
import { CreateUserCommand } from '../types/commands/create-user.command';
import { UpdateUserCommand } from '../types/commands/update-user.command';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/users`;

  private readonly _users = signal<UserResponse[]>([]);
  private readonly _selectedUser = signal<UserResponse | null>(null);
  private readonly _isLoading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly users = this._users.asReadonly();
  readonly selectedUser = this._selectedUser.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly error = this._error.asReadonly();

  loadUsers(): void {
    this._isLoading.set(true);
    this._error.set(null);

    this.http.get<UserResponse[]>(this.apiUrl).subscribe({
      next: (data) => {
        this._users.set(data);
        this._isLoading.set(false);
      },
      error: (err) => {
        this._error.set(err.message ?? 'Failed to load users');
        this._isLoading.set(false);
      },
    });
  }

  loadUserById(id: string): void {
    this._isLoading.set(true);
    this._error.set(null);

    this.http.get<UserResponse>(`${this.apiUrl}/${id}`).subscribe({
      next: (user) => {
        this._selectedUser.set(user);
        this._isLoading.set(false);
      },
      error: (err) => {
        this._error.set(err.message ?? 'Failed to load user');
        this._isLoading.set(false);
      },
    });
  }

  createUser(cmd: CreateUserCommand): Observable<UserResponse> {
    return this.http.post<UserResponse>(this.apiUrl, cmd);
  }

  updateUser(id: string, cmd: UpdateUserCommand): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.apiUrl}/${id}`, cmd);
  }

  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  clearSelectedUser(): void {
    this._selectedUser.set(null);
  }
}
