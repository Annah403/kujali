import { AddNoteToBudgetCommand } from './add-note.command';
import { ICommandHandler } from './command-handler.interface';

export interface AddNoteToBudgetResult {
    success: boolean;
    message?: string;
}

export class AddNoteToBudgetHandler
    implements ICommandHandler<AddNoteToBudgetCommand> {
    constructor(private readonly getRepository: any) { } // inject your repo

    async execute(command: AddNoteToBudgetCommand): Promise<void> {
        if (!command.note || !command.budgetId) {
            throw new Error('Budget ID and content are required');
        }

        // Call repository to save note
        await this.getRepository.addNote({
            budgetId: command.budgetId,
            content: command.note,
            createdBy: command.createdBy,
            createdAt: new Date().toISOString(),
        });
    }
}
