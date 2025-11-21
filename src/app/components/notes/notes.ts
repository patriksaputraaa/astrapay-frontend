import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotesService, Note } from '../../services/notes';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notes.html',
  styleUrl: './notes.css'
})
export class NotesComponent {
  notes = signal<Note[]>([]);
  newNote: Note = { title: '', content: '' };
  selectedNote: Note | null = null;
  loading = signal(false);

  constructor(private notesService: NotesService) {
    this.loadNotes();
  }

  loadNotes() {
    this.loading.set(true);
    this.notesService.getNotes().subscribe({
      next: data => {
        this.notes.set(data);
        this.loading.set(false);
      },
      error: err => {
        console.error('Failed loading notes', err);
        this.loading.set(false);
      }
    });
  }

  addNote() {
    if (!this.newNote.title || this.newNote.title.trim() === '') {
      alert("Title tidak boleh kosong!");
      return;
    }
    if (!this.newNote.content || this.newNote.content.trim() === '') {
      alert("Content tidak boleh kosong!");
      return;
    }
    this.notesService.createNote(this.newNote).subscribe(() => {
      this.newNote = { title: '', content: '' };
      this.loadNotes();
    }, err => console.error(err));
  }

  edit(note: Note) {
    this.selectedNote = { ...note };
  }

  updateNote() {
    if (!this.selectedNote || !this.selectedNote.id) return;
    this.notesService.updateNote(this.selectedNote.id, this.selectedNote)
      .subscribe(() => {
        this.selectedNote = null;
        this.loadNotes();
      }, err => console.error(err));
  }

  delete(id?: number) {
    if (!id) return;
    if (!confirm('Delete this note?')) return;
    this.notesService.deleteNote(id).subscribe(() => this.loadNotes(), err => console.error(err));
  }
}
