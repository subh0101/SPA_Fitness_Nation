import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-membership',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './membership.component.html',
  styleUrls: ['./membership.component.css']
})
export class MembershipComponent {

  member = {
    name: '',
    email: '',
    phone: '',
    address: '',
    payment: '',
  };

  // ✅ Add this property so template can use it
  submitted: boolean = false;

  submitForm(form: NgForm) {
    if (form.valid) {
      this.submitted = true;
      console.log('Form Submitted:', this.member);
      form.resetForm();
    } else {
      this.submitted = false;
      alert('Please fill all required fields correctly.');
    }
  }
}
