import { EventType, IncrementalSource } from '@sentry/rrweb-types';
import type { eventWithTime } from '@sentry/rrweb-types';

const now = Date.now();
// A page recorded while its document held only a doctype, e.g. right after
// `document.open(); document.write('<!DOCTYPE html>')`. The `<html>` element
// arrives in a later mutation.
const events: eventWithTime[] = [
  {
    type: EventType.Meta,
    data: {
      href: 'http://localhost',
      width: 1200,
      height: 500,
    },
    timestamp: now,
  },
  {
    type: EventType.FullSnapshot,
    data: {
      node: {
        id: 1,
        type: 0,
        childNodes: [
          { id: 2, name: 'html', type: 1, publicId: '', systemId: '' },
        ],
      },
      initialOffset: { top: 0, left: 0 },
    },
    timestamp: now,
  },
  {
    type: EventType.IncrementalSnapshot,
    data: {
      source: IncrementalSource.Mutation,
      texts: [],
      attributes: [],
      removes: [],
      adds: [
        {
          parentId: 1,
          nextId: null,
          node: {
            type: 2,
            tagName: 'html',
            attributes: {},
            childNodes: [],
            id: 3,
          },
        },
        {
          parentId: 3,
          nextId: null,
          node: {
            type: 2,
            tagName: 'body',
            attributes: {},
            childNodes: [],
            id: 5,
          },
        },
        {
          parentId: 3,
          nextId: 5,
          node: {
            type: 2,
            tagName: 'head',
            attributes: {},
            childNodes: [],
            id: 4,
          },
        },
        {
          parentId: 5,
          nextId: null,
          node: {
            type: 2,
            tagName: 'p',
            attributes: {},
            childNodes: [],
            id: 6,
          },
        },
        {
          parentId: 6,
          nextId: null,
          node: { type: 3, textContent: 'loaded', id: 7 },
        },
      ],
    },
    timestamp: now + 500,
  },
];

export default events;
