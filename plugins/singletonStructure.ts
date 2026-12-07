import type { DocumentDefinition } from "sanity";
import type { StructureResolver } from "sanity/structure";

/** Lists each singleton type as a single editable document above the regular document types. */
export const singletonStructure =
  (singletonTypeDefs: DocumentDefinition[]): StructureResolver =>
  (S) => {
    const singletonListItems = singletonTypeDefs.map((typeDef) =>
      S.listItem()
        .title(typeDef.title || typeDef.name)
        .icon(typeDef.icon)
        .child(
          S.editor()
            .id(typeDef.name)
            .schemaType(typeDef.name)
            .documentId(typeDef.name),
        ),
    );

    const singletonNames = new Set(singletonTypeDefs.map(({ name }) => name));
    const defaultListItems = S.documentTypeListItems().filter((listItem) => {
      const listItemId = listItem.getId();
      return listItemId !== undefined && !singletonNames.has(listItemId);
    });

    return S.list()
      .title("Content")
      .items([...singletonListItems, S.divider(), ...defaultListItems]);
  };
