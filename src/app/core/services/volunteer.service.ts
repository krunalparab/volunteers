import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface Volunteer {
  vol_id?: number;
  vol_name: string;
  vol_dept: string;
  vol_role: string;
  vol_phone: string;
}

export interface ApiResponse {
  errorCode: string | null;
  errorDesc: string | null;
  data: any;
}

@Injectable({
  providedIn: 'root'
})
export class VolunteerService {
  private apiUrl = 'http://localhost:8088/volunteers';
  
  constructor(private http: HttpClient) {}

  // Get all volunteers
  getVolunteers(): Observable<Volunteer[]> {
    return this.http.get<ApiResponse>(this.apiUrl).pipe(
      map(response => {
        if (response.errorCode) {
          throw new Error(response.errorDesc || 'Error fetching volunteers');
        }
        return response.data as Volunteer[];
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('Error fetching volunteers from backend:', error);
        return throwError(() => new Error('Failed to load volunteers. Please try again later.'));
      })
    );
  }

  // Get volunteer by ID
  getVolunteerById(id: number): Observable<Volunteer> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (response.errorCode) {
          throw new Error(response.errorDesc || 'Error fetching volunteer');
        }
        return response.data as Volunteer;
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('Error fetching volunteer by ID:', error);
        return throwError(() => new Error('Failed to load volunteer details. Please try again later.'));
      })
    );
  }

  // Create new volunteer
  createVolunteer(volunteer: Volunteer): Observable<Volunteer> {
    console.log('Volunteer service received data:', volunteer);
    
    // Ensure all required fields are present and properly formatted
    const formattedVolunteer = {
      vol_name: volunteer.vol_name?.trim(),
      vol_dept: volunteer.vol_dept?.trim(),
      vol_role: volunteer.vol_role?.trim(),
      vol_phone: volunteer.vol_phone?.trim()
    };
    
    console.log('Formatted volunteer data being sent to API:', formattedVolunteer);
    
    return this.http.post<ApiResponse>(this.apiUrl, formattedVolunteer).pipe(
      map(response => {
        if (response.errorCode) {
          throw new Error(response.errorDesc || 'Error creating volunteer');
        }
        return response.data as Volunteer;
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('Error creating volunteer:', error);
        if (error.status === 0) {
          // Connection error
          return throwError(() => new Error('Cannot connect to the server. Please check your connection.'));
        }
        return throwError(() => new Error(error.error?.message || 'Failed to create volunteer. Please try again later.'));
      })
    );
  }

  // Update volunteer
  updateVolunteer(id: number, volunteer: Volunteer): Observable<Volunteer> {
    return this.http.put<ApiResponse>(`${this.apiUrl}/${id}`, volunteer).pipe(
      map(response => {
        if (response.errorCode) {
          throw new Error(response.errorDesc || 'Error updating volunteer');
        }
        return response.data as Volunteer;
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating volunteer:', error);
        return throwError(() => new Error('Failed to update volunteer. Please try again later.'));
      })
    );
  }

  // Delete volunteer
  deleteVolunteer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error deleting volunteer:', error);
        return throwError(() => new Error('Failed to delete volunteer. Please try again later.'));
      })
    );
  }
}
