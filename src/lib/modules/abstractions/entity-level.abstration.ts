import {
	AggregateOptions,
	FilterQuery,
	Model,
	MongooseBaseQueryOptions,
	MongooseUpdateQueryOptions,
	PipelineStage,
	ProjectionType,
	QueryOptions,
	RootFilterQuery,
	UpdateQuery,
	UpdateWithAggregationPipeline,
} from 'mongoose'

export abstract class AbstractModelService<ModelType> {
	constructor(protected model: Model<ModelType>) {}

	findAll(filter: Partial<ModelType> | FilterQuery<ModelType>) {
		return this.model.find<ModelType>(filter)
	}

	aggregate(pipeline?: PipelineStage[], options?: AggregateOptions) {
		return this.model.aggregate<ModelType>(pipeline, options)
	}

	findOne(
		filter?: RootFilterQuery<ModelType>,
		projection?: ProjectionType<ModelType>,
		options?: QueryOptions<ModelType>
	) {
		return this.model.findOne<ModelType>(filter, projection, options)
	}

	findById(
		id: string,
		projection?: ProjectionType<ModelType> | null,
		options?: QueryOptions<ModelType> & { lean: true }
	) {
		return this.model.findById<ModelType>(id, projection, options)
	}

	count(filter?: RootFilterQuery<ModelType>) {
		return this.model.countDocuments(filter)
	}

	save(data: ModelType) {
		return this.model.create<ModelType>(data)
	}

	updateOne(
		filter?: RootFilterQuery<ModelType>,
		update?: UpdateQuery<ModelType>,
		options?: QueryOptions<ModelType> | null
	) {
		return this.model.findOneAndUpdate<ModelType>(filter, update, { ...options, new: true })
	}

	updateMany(
		filter: RootFilterQuery<ModelType>,
		update: UpdateQuery<ModelType> | UpdateWithAggregationPipeline,
		options?: MongooseUpdateQueryOptions<ModelType> | null
	) {
		return this.model.updateMany<ModelType>(filter, update, options)
	}

	delete(filter?: RootFilterQuery<ModelType>, options?: MongooseBaseQueryOptions<ModelType>) {
		return this.model.deleteOne(filter, options)
	}

	removeById(id: string) {
		return this.model.findByIdAndDelete<ModelType>(id)
	}
}
