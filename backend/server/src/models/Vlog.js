const mongoose = require("mongoose");

const VlogSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
			maxlength: 120
		},
		description: {
			type: String,
			required: true,
			trim: true,
			maxlength: 2000
		},
		views: {
			type: Number,
			default: 0
		},
		imageUrl: { type: String },
		videoUrl: { type: String },
		creator: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true
		},
		likes: [{ type: mongoose.SchemaTypes.ObjectId, ref: "User" }],
		likeCount: {
			type: Number,
			default: 0,
		},
		tags: [{ type: String, trim: true, lowercase: true }],
	},
	{ timestamps: true }
);

module.exports = mongoose.model("Vlog", VlogSchema);
