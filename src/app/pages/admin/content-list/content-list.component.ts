import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ContentDto } from '../../../models/contentdto-model'; // Model yollarını uyarlarsın
import{ ContentCategory } from '../../../models/content-category.model';
import { ContentService } from '../../../core/services/ContentService'; // Servis yolunu uyarlarsın
import { FormsModule } from '@angular/forms';
import { ContentTypeModalComponent } from '../../../custom-components/content-type-modal/content-type-modal.component';
import { API_CONFIG } from '../../../core/config/api.config';

@Component({
  selector: 'app-content-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ContentTypeModalComponent],
  templateUrl: './content-list.component.html',
  styleUrls: ['./content-list.component.css']
})
export class ContentListComponent implements OnInit {
  contents: ContentDto[] = [];
  filteredContents: ContentDto[] = [];
  selectedCategory: ContentCategory | 'All' = 'All';
  showModal = false;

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
    const categoryMap = {
      [ContentCategory.Breathing]: 'Nefes',
      [ContentCategory.Music]: 'Müzik',
      [ContentCategory.Meditation]: 'Meditasyon',
      [ContentCategory.Game]: 'Oyun'
    };
    return categoryMap[category as ContentCategory] || 'Bilinmeyen';
  }

  getCategoryBadgeClass(category: ContentCategory | number): string {
    const categoryClassMap = {
      [ContentCategory.Breathing]: 'badge-breathing',
      [ContentCategory.Music]: 'badge-music',
      [ContentCategory.Meditation]: 'badge-meditation',
      [ContentCategory.Game]: 'badge-game'
    };
    return categoryClassMap[category as ContentCategory] || '';
  }

  getImageUrl(item: ContentDto): string {
    return item.imageUrl
      ? API_CONFIG.BASE_NET_URL + item.imageUrl
      : 'https://via.placeholder.com/56x56?text=+';
  }

  getTabPaneClass(): string {
    return `tab-pane-${this.selectedCategory === 'All' ? 'all' : this.getCategoryName(this.selectedCategory).toLowerCase()}`;
  }

  selectCategory(category: ContentCategory | 'All') {
    this.selectedCategory = category;
    this.applyFilter();
  }

  openAddContentModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  onContentTypeSelect(category: ContentCategory) {
    const routeMap = {
      [ContentCategory.Breathing]: 'breathing',
      [ContentCategory.Music]: 'music',
      [ContentCategory.Meditation]: 'meditation',
      [ContentCategory.Game]: 'game'
    };
    const route = routeMap[category];
    this.router.navigate([`/admin/contents/${route}/create`]);
    this.closeModal();
  }

  protected readonly ContentCategory = ContentCategory;
}
