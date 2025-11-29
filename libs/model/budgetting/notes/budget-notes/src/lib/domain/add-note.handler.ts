import { AddNoteToBudgetCommand, AddNoteToBudgetResult } from './add-note.command';
import { ICommandHandler } from './i-command-handler.interface';
import { FunctionHandler } from './function-handler';

export class AddNoteToBudgetHandler
  extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult>
  implements ICommandHandler<AddNoteToBudgetCommand>
{
  public async execute(command: AddNoteToBudgetCommand): Promise<AddNoteToBudgetResult> {
    const { budgetId, content, authorId } = command;

    if (!budgetId) throw new Error('Budget ID is required');
    if (!content || content.trim().length === 0)
      throw new Error('Note content cannot be empty.');
    if (!authorId) throw new Error('Author ID is required');

    const repo = this.getRepository('budget-notes');  

    await repo.addNote(budgetId, {
      content,
      authorId,
      createdAt: command.createdAt,
    });

    return { success: true };
  }
}
