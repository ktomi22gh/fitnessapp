/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3845069049")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.id != \"\"",
    "deleteRule": "client = @request.auth.id || owner = @request.auth.id || (@collection.client_access.client ?= client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\" && @collection.client_access.permission ?= \"editor\")",
    "listRule": "client = @request.auth.id || owner = @request.auth.id || (@collection.client_access.client ?= client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\")",
    "updateRule": "client = @request.auth.id || owner = @request.auth.id || (@collection.client_access.client ?= client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\" && @collection.client_access.permission ?= \"editor\")",
    "viewRule": "client = @request.auth.id || owner = @request.auth.id || (@collection.client_access.client ?= client && @collection.client_access.trainer ?= @request.auth.id && @collection.client_access.status ?= \"accepted\")"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3845069049")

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
