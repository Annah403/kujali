export class AddNoteToBudgetCommand {
    constructor(
        public readonly budgetId: string,
        public readonly note: string,
        public readonly createdBy: string,
        public readonly createdAt: string,
    ) { }
}
