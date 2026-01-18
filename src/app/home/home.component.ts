import { Component, OnInit } from '@angular/core';
import { PortfolioService, Skill } from '../services/portfolio.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="hero bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-5xl font-bold mb-4">Welcome to My Portfolio</h1>
        <p class="text-xl mb-8">Hi, I'm {{ personalInfo.name }} - A passionate {{ personalInfo.title }}</p>
        <a routerLink="/projects" class="bg-white text-blue-600 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition duration-300 inline-block">
          View My Work
        </a>
      </div>
    </section>

    <section class="about-preview py-16">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row items-center">
          <div class="md:w-1/3 mb-8 md:mb-0">
            <img src="https://via.placeholder.com/300x300" alt="Profile" class="rounded-full w-64 h-64 object-cover border-4 border-gray-200">
          </div>
          <div class="md:w-2/3 md:pl-12">
            <h2 class="text-3xl font-bold mb-4">About Me</h2>
            <p class="text-lg mb-4">
              {{ personalInfo.bio }}
            </p>
            <p class="text-lg">
              My passion lies in creating clean, efficient, and user-friendly solutions that solve real-world problems.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="skills py-16 bg-gray-100">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">My Skills</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          @for (skill of skills; track skill.id) {
            <div class="skill-card bg-white p-6 rounded-lg shadow-md text-center">
              <div class="skill-icon text-4xl mb-4">{{ skill.icon }}</div>
              <h3 class="text-xl font-semibold">{{ skill.name }}</h3>
              <p class="text-gray-600 mt-2">{{ skill.level }}%</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class HomeComponent implements OnInit {
  personalInfo: any = {};
  skills: Skill[] = [];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.personalInfo = this.portfolioService.getPersonalInfo();
    this.skills = this.portfolioService.getSkills();
  }
}