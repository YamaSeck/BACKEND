import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TachesComponent } from './taches';

describe('Taches', () => {
  let component: TachesComponent ;
  let fixture: ComponentFixture<TachesComponent >;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TachesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TachesComponent );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
