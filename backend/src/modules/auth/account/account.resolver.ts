import { Resolver } from '@nestjs/graphql';
import { AccountService } from './account.service';

@Resolver('Account')
export class AccountResolver {
  public constructor(private readonly accountService: AccountService) {}
}
