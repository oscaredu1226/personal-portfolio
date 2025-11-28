import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeBackground } from './code-background';

describe('CodeBackground', () => {
  let component: CodeBackground;
  let fixture: ComponentFixture<CodeBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeBackground]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CodeBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
