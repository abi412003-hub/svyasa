/**
 * Google Translate wraps text nodes in <font> elements. React then tries to remove
 * or insert next to nodes that are no longer where it left them and throws.
 * This well-known guard (facebook/react#11538) makes those calls fail softly.
 */
export const patchDomForTranslation = () => {
  if (typeof Node !== "function" || !Node.prototype) return;
  const proto = Node.prototype as Node & { __svyasaPatched?: boolean };
  if (proto.__svyasaPatched) return;
  proto.__svyasaPatched = true;

  const removeChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      if (child.parentNode) child.parentNode.removeChild(child);
      return child;
    }
    return removeChild.call(this, child) as T;
  };

  const insertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, newNode: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return insertBefore.call(this, newNode, null) as T;
    return insertBefore.call(this, newNode, ref) as T;
  };
};
