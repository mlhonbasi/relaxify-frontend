import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { trigger, state, style, animate, transition } from '@angular/animations';
import { getUserNameFromToken } from '../../core/utils/JwtHelper';
import { ChatWidgetComponent } from '../../custom-components/chat-widget/chat-widget.component';
import {RecommendationCardComponent} from '../../custom-components/recommendation-card/recommendation-card.component';
import { NotificationContainerComponent } from '../../custom-components/notification-container/notification-container.component';
import {
  StressPredictionCardComponent
} from '../../custom-components/stress-prediction-card/stress-prediction-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, RecommendationCardComponent, StressPredictionCardComponent, NotificationContainerComponent, ChatWidgetComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  animations: [
    trigger('fadeInOut', [
      state('void', style({
        opacity: 0,
        transform: 'translateY(20px)'
      })),
      transition(':enter', [
        animate('0.6s ease-out', style({
          opacity: 1,
          transform: 'translateY(0)'
        }))
      ])
    ])
  ]
})
export class HomeComponent implements OnInit {
  userName = getUserNameFromToken() ?? "Guest";
  features = [
    {
      icon: 'brain',
      title: 'Stress Management',
      description: 'Learn effective techniques to manage daily stress and anxiety'
    },
    {
      icon: 'heart',
      title: 'Mental Wellness',
      description: 'Improve your mental health with guided practices'
    },
    {
      icon: 'clock',
      title: 'Quick Sessions',
      description: 'Find peace in just 5-10 minutes a day'
    },
    {
      icon: 'users',
      title: 'Community Support',
      description: 'Join a community of mindful individuals'
    }
  ];

  testimonials = [
    {
      image: '/assets/images/testimonial1.jpg',
      text: 'Relaxify has completely transformed my daily routine. I feel more centered and peaceful than ever.',
      author: 'Sarah Johnson'
    },
    {
      image: '/assets/images/testimonial2.jpg',
      text: 'The guided meditations are perfect for beginners like me. I\'ve noticed a significant reduction in my anxiety.',
      author: 'Michael Chen'
    },
    {
      image: '/assets/images/testimonial3.jpg',
      text: 'The sleep programs have helped me overcome my insomnia. I now sleep better than ever!',
      author: 'Emma Davis'
    }
  ];

  showRecommendation = true;
  showStressPrediction = true;

  onCloseRecommendation() {
    this.showRecommendation = false;
  }
  onCloseStressPrediction() {
    this.showStressPrediction = false;
  }

  ngOnInit() {
    // Add any initialization logic here
  }
}
