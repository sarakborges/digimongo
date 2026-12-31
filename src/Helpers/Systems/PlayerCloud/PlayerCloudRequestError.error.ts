export class PlayerCloudRequestError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message)
    this.name = 'PlayerCloudRequestError'
  }
}
