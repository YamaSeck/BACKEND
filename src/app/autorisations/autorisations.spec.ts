import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Autorisations } from './autorisations';

describe('Autorisations', () => {
  let component: Autorisations;
  let fixture: ComponentFixture<Autorisations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Autorisations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Autorisations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
