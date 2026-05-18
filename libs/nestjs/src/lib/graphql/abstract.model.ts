import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType({
  isAbstract: true, // not add to schema - but add to any subclass
})
export class AbstractModel {
  @Field(() => ID)
  id: number;
}
