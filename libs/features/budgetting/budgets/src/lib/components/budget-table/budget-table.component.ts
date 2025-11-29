import { Component, Input, computed, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-budget-table',
  templateUrl: './budget-table.component.html',
  styleUrls: ['./budget-table.component.scss'],
})
export class BudgetTableComponent {

  // Incoming SIGNALS from parent
  @Input() budgets!: any; // expected: signal<any[]>
  @Input() selectedBudgetId!: any; // expected: signal<string | null>

  @Output() selectBudget = new EventEmitter<string | null>();

  // derived signal
  rows = computed(() => {
    const data = this.budgets();
    return data?.map((b: any) => ({
      id: b.id ?? b.budgetId,
      name: b.name ?? 'Untitled',
      amount: b.amount ?? 0
    })) || [];
  });

  total = computed(() => this.rows().length);

  choose(id: string) {
    this.selectBudget.emit(id);
  }
}
