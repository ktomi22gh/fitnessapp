/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3011519073")

  // update collection data
  unmarshal({
    "createRule": "workout.client = @request.auth.id || workout.owner = @request.auth.id || (@collection.client_access.client ?= workout.client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\" && @collection.client_access.permission ?= \"editor\")",
    "deleteRule": "workout.client = @request.auth.id || workout.owner = @request.auth.id || (@collection.client_access.client ?= workout.client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\" && @collection.client_access.permission ?= \"editor\")",
    "listRule": "workout.client = @request.auth.id || workout.owner = @request.auth.id || (@collection.client_access.client ?= workout.client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\")",
    "updateRule": "workout.client = @request.auth.id || workout.owner = @request.auth.id || (@collection.client_access.client ?= workout.client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\" && @collection.client_access.permission ?= \"editor\")",
    "viewRule": "workout.client = @request.auth.id || workout.owner = @request.auth.id || (@collection.client_access.client ?= workout.client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\")"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3011519073")

  // update collection data
  unmarshal({
    "createRule": null,
    "deleteRule": null,
    "listRule": null,
    "updateRule": null,
    "viewRule": null
  }, collection)

  return app.save(collection)
})
