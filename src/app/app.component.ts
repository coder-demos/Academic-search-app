import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AiAssistantComponent } from './ai-assistant/ai-assistant.component';
import { KeywordSearchComponent } from './keyword-search/keyword-search.component';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AiAssistantComponent, KeywordSearchComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'academic-search-app';
  activeTab: 'ai' | 'keyword' = 'ai'; // default is 'ai'

  switchTab(tab: 'ai' | 'keyword') {
    this.activeTab = tab;
  }
}
