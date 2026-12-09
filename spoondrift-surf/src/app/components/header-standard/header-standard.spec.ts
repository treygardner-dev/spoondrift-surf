import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderStandard } from './header-standard';

describe('HeaderStandard', () => {
  let component: HeaderStandard;
  let fixture: ComponentFixture<HeaderStandard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderStandard],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderStandard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
