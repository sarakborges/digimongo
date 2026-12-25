export type PlayerProfileRenameControlProps = {
  name: string
  onRename: (name: string) => boolean | Promise<boolean>
}
