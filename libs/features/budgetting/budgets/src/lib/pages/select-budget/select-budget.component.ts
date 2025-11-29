import { Component, inject, computed, effect } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BudgetService } from '../../services/budget.service';

@Component({
  selector: 'app-select-budget',
  templateUrl: './select-budget.component.html',
  styleUrls: ['./select-budget.component.scss'],
})
export class SelectBudgetComponent {
  private budgetService = inject(BudgetService);

  overview = toSignal(this.budgetService.overview$, { initialValue: [] });
  sharedBudgets = toSignal(this.budgetService.sharedBudgets$, { initialValue: [] });

  allBudgets = computed(() => [
    ...this.overview(),
    ...this.sharedBudgets(),
  ]);

  selectedBudgetId = toSignal(this.budgetService.selectedBudgetId$, { initialValue: null });

  constructor() {
    effect(() => {
      const budgets = this.allBudgets();
      if (budgets.length > 0) {
        console.log('Budgets loaded:', budgets.length);
      }
    });
  }

  updateSelectedBudget(id: string | null) {
    this.budgetService.setSelectedBudget(id);
  }
}
