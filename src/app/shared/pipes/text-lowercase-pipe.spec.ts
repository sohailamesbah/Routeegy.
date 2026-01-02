import { TextLowercasePipe } from './text-lowercase-pipe';

describe('TextLowercasePipe', () => {
  it('create an instance', () => {
    const pipe = new TextLowercasePipe();
    expect(pipe).toBeTruthy();
  });
});
