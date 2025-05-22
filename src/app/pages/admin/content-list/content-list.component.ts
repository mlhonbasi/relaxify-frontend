import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ContentDto } from '../../../models/contentdto-model'; // Model yollarını uyarlarsın
import{ ContentCategory } from '../../../models/content-category.model';
import { ContentService } from '../../../core/services/ContentService'; // Servis yolunu uyarlarsın
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-content-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './content-list.component.html',
  styleUrls: ['./content-list.component.css']
})
export class ContentListComponent implements OnInit {
  contents: ContentDto[] = [];
  filteredContents: ContentDto[] = [];
  selectedCategory: ContentCategory | 'All' = 'All';

  constructor(private contentService: ContentService, private router: Router) {}

  ngOnInit(): void {
    this.fetchContents();
  }

  fetchContents() {
    this.contentService.getAll().subscribe({
      next: (data) => {
        this.contents = data;
        this.applyFilter();
      },
      error: () => console.error('❌ İçerikler yüklenemedi')
    });
  }

  applyFilter() {
    if (this.selectedCategory === 'All') {
      this.filteredContents = this.contents;
    } else {
      this.filteredContents = this.contents.filter(
        c => c.category === Number(this.selectedCategory)
      );
    }
  }

  onEdit(content: ContentDto) {
    const routeMap = {
      0: 'breathing',
      1: 'music',
      2: 'meditation',
      3: 'game'
    };
    const route = routeMap[content.category];
    this.router.navigate([`/admin/contents/${route}/${content.id}`]);
  }

  onDelete(content: ContentDto) {
    if (confirm(`"${content.title}" içeriğini silmek istediğine emin misin?`)) {
      this.contentService.delete(content.id).subscribe(() => {
        this.fetchContents();
      });
    }
  }

  getCategoryName(category: ContentCategory | number | string): string {
    switch (Number(category)) {
      case ContentCategory.Breathing:
        return 'Nefes';
      case ContentCategory.Music:
        return 'Müzik';
      case ContentCategory.Meditation:
        return 'Meditasyon';
      case ContentCategory.Game:
        return 'Oyun';
      default:
        return '-';
    }
  }

  selectCategory(category: ContentCategory | 'All') {
    this.selectedCategory = category;
    this.applyFilter();
  }

  getTabPaneClass(): string {
    switch (this.selectedCategory) {
      case ContentCategory.Breathing:
        return 'tab-pane-breathing';
      case ContentCategory.Music:
        return 'tab-pane-music';
      case ContentCategory.Meditation:
        return 'tab-pane-meditation';
      case ContentCategory.Game:
        return 'tab-pane-game';
      default:
        return 'tab-pane-all';
    }
  }

  getCategoryBadgeClass(category: ContentCategory | number | string): string {
    switch (Number(category)) {
      case ContentCategory.Breathing:
        return 'badge-breathing';
      case ContentCategory.Music:
        return 'badge-music';
      case ContentCategory.Meditation:
        return 'badge-meditation';
      case ContentCategory.Game:
        return 'badge-game';
      default:
        return 'badge-all';
    }
  }

  protected readonly ContentCategory = ContentCategory;
}
