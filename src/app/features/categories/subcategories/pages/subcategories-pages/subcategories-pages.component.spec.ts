import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubcategoriesPagesComponent } from './subcategories-pages.component';

describe('SubcategoriesPagesComponent', () => {
  let component: SubcategoriesPagesComponent;
  let fixture: ComponentFixture<SubcategoriesPagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubcategoriesPagesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubcategoriesPagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
