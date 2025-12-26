import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Imovie } from '../component/model/type';
import { moviesData } from '../component/data/data';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss']
})
export class MovieComponent {

  constructor(private snackBar: MatSnackBar) { }

  isInEditMode: boolean = false;
  movieArr: Imovie[] = moviesData
  editId!: string

  @ViewChild('movieTitle') movieTitle!: ElementRef<HTMLInputElement>
  @ViewChild('movieDescription') movieDescription!: ElementRef<HTMLInputElement>
  @ViewChild('movieImage') movieImage!: ElementRef<HTMLInputElement>

  onAdd(): void {
    let title = this.movieTitle.nativeElement.value.trim();
    let desc = this.movieDescription.nativeElement.value.trim();
    let img = this.movieImage.nativeElement.value.trim();
    if (!title || !desc || !img) return;
    let createObj: Imovie = {
      name: title,
      description: desc,
      image: img,
      id: Date.now().toString()
    }
    this.movieArr.unshift(createObj);
    this.movieTitle.nativeElement.value = ""
    this.movieDescription.nativeElement.value = ""
    this.movieImage.nativeElement.value = ""
    this.snackBar.open(`MOVIE ADDED SUCCESSFULLY`, 'close', {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }
  onRemove(id: string): void {
    let index = this.movieArr.findIndex(m => m.id === id);
    if (index > -1) {
      this.movieArr.splice(index, 1)
    }
    this.snackBar.open(`MOVIE REMOVED SUCCESSFULLY`, 'close', {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }
  onEdit(mov: Imovie): void {
    this.movieTitle.nativeElement.value = mov.name
    this.movieDescription.nativeElement.value = mov.description
    this.movieImage.nativeElement.value = mov.image
    this.isInEditMode = true;
    this.editId = mov.id
  }
  onUpdate(): void {
    let update_movie: Imovie = {
      name: this.movieTitle.nativeElement.value,
      description: this.movieDescription.nativeElement.value,
      image: this.movieImage.nativeElement.value,
      id: this.editId
    }
    let getIndex = this.movieArr.findIndex(m => m.id === update_movie.id);
    this.movieArr[getIndex] = update_movie;
    this.isInEditMode = false;
    this.movieTitle.nativeElement.value = "";
    this.movieDescription.nativeElement.value = "";
    this.movieImage.nativeElement.value = "";
    this.snackBar.open(`MOVIE UPDATED SUCCESSFULLY`,'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    })
  }
}
