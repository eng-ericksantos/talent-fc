import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PurchaseDocument = HydratedDocument<Purchase>;

@Schema({ timestamps: { createdAt: true, updatedAt: false }, collection: 'purchases' })
export class Purchase {
  @Prop({ required: true, index: true })
  uid: string;

  @Prop({ required: true, unique: true })
  paymentId: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  status: string;
}

export const PurchaseSchema = SchemaFactory.createForClass(Purchase);
