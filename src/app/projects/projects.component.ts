import { Component, OnInit } from '@angular/core';
import { PortfolioService, Project } from '../services/portfolio.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section class="projects-section py-16">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold mb-4">My Projects</h1>
          <p class="text-xl text-gray-600">Check out some of my recent work</p>
          <div class="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          @for (project of projects; track project.id) {
            <div class="project-card bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img [src]="project.imageUrl" [alt]="project.title" class="w-full h-48 object-cover">
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2">{{ project.title }}</h3>
                <p class="text-gray-600 mb-4">{{ project.description }}</p>
                <div class="tags flex flex-wrap gap-2 mb-4">
                  @for (tech of project.technologies; track tech) {
                    <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">{{ tech }}</span>
                  }
                </div>
                <div class="project-actions">
                  <a [href]="project.demoUrl" class="bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-600 transition inline-block">View Demo</a>
                  <a [href]="project.githubUrl" class="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50 transition inline-block">Source Code</a>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.projects = this.portfolioService.getProjects();
  }
}