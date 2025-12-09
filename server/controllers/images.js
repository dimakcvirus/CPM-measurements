const Task = require("../models/Task");

async function deleteImage(taskId, imageUrl) {
  return await Task.findByIdAndUpdate(taskId, {
    $pull: { images: imageUrl },
  });
}

module.exports = {
  deleteImage,
};
