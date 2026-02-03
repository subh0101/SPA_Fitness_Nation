import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  programs = [
    {
      img: 'https://www.mensjournal.com/.image/c_fill,w_1200,h_1200,g_faces:center/MTk2MTM2NDUyNTkwMjE2MzM3/bodybuilder-dumbbells-gym-1280.jpg',
      title: 'Strength Training',
      description: 'Build muscle and increase endurance with our expert trainers.',
      duration: 'Duration: 8 weeks',
    },
    {
      img: 'https://www.shutterstock.com/image-photo/young-man-sportswear-running-on-600nw-435565456.jpg',
      title: 'Cardio Program',
      description: 'Improve heart health and stamina through high-energy workouts.',
      duration: 'Duration: 6 weeks',
    },
    {
      img: 'https://www.yogabasics.com/yogabasics2025/wp-content/uploads/2016/05/Yoga-for-Flexibility.jpg',
      title: 'Yoga & Flexibility',
      description: 'Enhance flexibility and balance with guided yoga sessions.',
      duration: 'Duration: 4 weeks',
    },
  ];

  trainers = [
    {
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjDR9C72sp4_8e3pDor9yruP1TizAtRm4wjg&s',
      name: 'Muskesh Gehlot',
      specialty: 'Strength & Conditioning Coach',
    },
    {
      img: 'https://c.ndtvimg.com/2024-04/2o5gs4g_rohit-khatri_625x300_02_April_24.jpg',
      name: 'Rohit Khatri',
      specialty: 'Cardio and Endurance Trainer',
    },
    {
      img: 'https://t3.ftcdn.net/jpg/01/29/57/42/360_F_129574257_dRatFS0QowZBK3bxCA1dqG7ZQeHvYSV2.jpg',
      name: 'Arjun Patel',
      specialty: 'Yoga & Flexibility Expert',
    },
  ];

  openSignup() {
    window.location.href = '/join';
  }
}
