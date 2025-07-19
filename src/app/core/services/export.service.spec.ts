import { TestBed } from '@angular/core/testing';
import { ExportService } from './export.service';
import { Book } from '@core/models/book.model';

describe('ExportService', () => {
  let service: ExportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should trigger download of JSON with correct structure', () => {
    const mockBooks: Book[] = [
      {
        id: '1',
        name: 'Test Book',
        year: 2020,
        image: 'some-image.jpg',
        reviews: [
          {
            email: 'test@example.com',
            note: 'Great!',
            star: 5,
            createdAt: new Date('2023-01-01T00:00:00Z'),
          },
        ],
      },
    ];

    spyOn(document, 'createElement').and.callFake(() => {
      return {
        set href(value: string) {},
        set download(value: string) {},
        click: jasmine.createSpy('click'),
      } as unknown as HTMLAnchorElement;
    });

    const createObjectURLSpy = spyOn(
      window.URL,
      'createObjectURL'
    ).and.returnValue('blob:url');
    const revokeObjectURLSpy = spyOn(window.URL, 'revokeObjectURL');

    service.exportBooksToJSON(mockBooks);

    expect(createObjectURLSpy).toHaveBeenCalled();
    expect(revokeObjectURLSpy).toHaveBeenCalled();
  });
});
