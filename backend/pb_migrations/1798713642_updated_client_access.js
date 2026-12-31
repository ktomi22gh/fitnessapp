/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3137035670")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.id != \"\" && (client = @request.auth.id || trainer = @request.auth.id)",
    "deleteRule": "client = @request.auth.id || trainer = @request.auth.id",
    "listRule": "client = @request.auth.id || trainer = @request.auth.id",
    "updateRule": "client = @request.auth.id || trainer = @request.auth.id",
    "viewRule": "client = @request.auth.id || trainer = @request.auth.id"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3137035670")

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
