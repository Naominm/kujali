
export abstract class FunctionHandler<TCommand, TResult> {

  protected getRepository(repoName: string) {
    return {
      addNote: async (budgetId: string, note: any) => {
        // Placeholder—just simulating the behavior for structural correctness
        console.log(`Simulated addNote to repo "${repoName}" on budget "${budgetId}"`, note);
      }
    };
  }

  abstract execute(command: TCommand): Promise<TResult>;
}
