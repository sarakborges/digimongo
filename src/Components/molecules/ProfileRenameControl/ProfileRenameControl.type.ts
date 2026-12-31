export type ProfileRenameControlProps = {
  name: string
  onRename: (name: string) => boolean | Promise<boolean>
}
