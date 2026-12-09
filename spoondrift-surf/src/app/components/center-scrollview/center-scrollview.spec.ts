import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CenterScrollview } from './center-scrollview';

describe('CenterScrollview', () => {
  let component: CenterScrollview;
  let fixture: ComponentFixture<CenterScrollview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterScrollview],
    }).compileComponents();

    fixture = TestBed.createComponent(CenterScrollview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
