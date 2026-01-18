import { Component, OnInit } from '@angular/core';
import { PortfolioService, Experience } from '../services/portfolio.service';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="about-section py-16">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold mb-4">About Me</h1>
          <div class="w-24 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div class="flex flex-col md:flex-row items-center">
          <div class="md:w-1/3 mb-8 md:mb-0">
            <img src="https://via.placeholder.com/400x400" alt="Profile Picture" class="rounded-lg shadow-xl w-full">
          </div>

          <div class="md:w-2/3 md:pl-12">
            <h2 class="text-2xl font-bold mb-4">Hi, I'm {{ personalInfo.name }}</h2>
            <p class="text-lg mb-6">
              {{ personalInfo.bio }}
            </p>

            <div class="mb-6">
              <h3 class="text-xl font-semibold mb-3">Personal Information</h3>
              <ul class="space-y-2">
                <li><strong>Status:</strong> {{ personalInfo.status }}</li>
                <li><strong>Nationality:</strong> {{ personalInfo.nationality }}</li>
                <li><strong>Gender:</strong> {{ personalInfo.gender }}</li>
              </ul>
            </div>

            <div class="mb-6">
              <h3 class="text-xl font-semibold mb-3">Education</h3>
              <ul class="list-disc pl-6 space-y-2">
                <li><strong>Bachelor of Science (Computer Science)</strong> - Federal University Wukari (Expected 2026)</li>
                <li><strong>Secondary School Certificate</strong> - Ifako International Schools (2016-2022)</li>
              </ul>
            </div>

            <div>
              <h3 class="text-xl font-semibold mb-3">Interests</h3>
              <div class="flex flex-wrap gap-2">
                <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">Web Development</span>
                <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full">Mobile Development</span>
                <span class="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">UI/UX Design</span>
                <span class="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">Cloud Computing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="experience py-16 bg-gray-100">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">My Experience</h2>

        <div class="max-w-3xl mx-auto">
          @for (exp of experiences; track exp.id) {
            <div class="timeline-item bg-white p-6 rounded-lg shadow-md mb-8">
              <div class="date text-blue-600 font-bold mb-2">{{ exp.period }}</div>
              <h3 class="text-xl font-semibold mb-1">{{ exp.position }}</h3>
              <h4 class="text-gray-600 mb-3">{{ exp.company }}</h4>
              <p>{{ exp.description }}</p>
              <div class="mt-3">
                <span class="font-semibold">Technologies:</span>
                @for (tech of exp.technologies; track tech) {
                  <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm ml-2">{{ tech }}</span>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class AboutComponent implements OnInit {
  personalInfo: any = {};
  experiences: Experience[] = [];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.personalInfo = this.portfolioService.getPersonalInfo();
    this.experiences = this.portfolioService.getExperiences();
  }
}