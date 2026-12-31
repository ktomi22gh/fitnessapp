/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1990744966")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.id = trainer",
    "deleteRule": "@request.auth.id = trainer",
    "listRule": "@request.auth.id = trainer || used = false",
    "updateRule": "used = false",
    "viewRule": "@request.auth.id = trainer || used = false"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1990744966")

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
